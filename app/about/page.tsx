import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Globe, Languages, Shield, Zap, Mic, Volume2 } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:to-gray-800 py-12">
      <div className="max-w-4xl mx-auto px-4 space-y-8">
        {/* Hero Section */}
        <div className="text-center space-y-6">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 dark:text-white">
            About <span className="text-blue-600">Speakz</span>
          </h1>
        </div>

        {/* Native Language Features */}
        <Card className="shadow-lg border-0 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="font-serif text-2xl flex items-center gap-3">
              <Volume2 className="h-6 w-6 text-blue-600" />
              Native Language Transcription Features
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Globe className="h-6 w-6 text-blue-600" />
                  <h3 className="font-serif font-semibold text-xl">Script Preservation</h3>
                </div>
                <ul className="space-y-3 text-gray-600 dark:text-gray-300">
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                    <span>
                      <strong>Devanagari Script</strong> - Authentic Hindi text rendering with proper font support
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                    <span>
                      <strong>Tamil Script</strong> - Native Tamil character recognition and display
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                    <span>
                      <strong>Latin Script</strong> - Standard English text with proper formatting
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                    <span>
                      <strong>Font Optimization</strong> - Specialized fonts for each script ensure readability
                    </span>
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Languages className="h-6 w-6 text-indigo-600" />
                  <h3 className="font-serif font-semibold text-xl">Language Selection</h3>
                </div>
                <ul className="space-y-3 text-gray-600 dark:text-gray-300">
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-indigo-600 rounded-full"></span>
                    <span>
                      <strong>Manual Selection</strong> - Choose your preferred language before speaking
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-indigo-600 rounded-full"></span>
                    <span>
                      <strong>Clear Language Focus</strong> - Optimized recognition for selected language
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-indigo-600 rounded-full"></span>
                    <span>
                      <strong>Context Awareness</strong> - Better understanding of language-specific patterns
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-indigo-600 rounded-full"></span>
                    <span>
                      <strong>Optimized Recognition</strong> - Enhanced accuracy for each supported language
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Shield className="h-6 w-6 text-purple-600" />
                  <h3 className="font-serif font-semibold text-xl">Quality Assurance</h3>
                </div>
                <ul className="space-y-3 text-gray-600 dark:text-gray-300">
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-purple-600 rounded-full"></span>
                    <span>
                      <strong>Accent Tolerance</strong> - Handles various regional accents and pronunciations
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-purple-600 rounded-full"></span>
                    <span>
                      <strong>Grammar Preservation</strong> - Maintains proper sentence structure and grammar
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-purple-600 rounded-full"></span>
                    <span>
                      <strong>Cultural Context</strong> - Respects linguistic nuances and cultural expressions
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-purple-600 rounded-full"></span>
                    <span>
                      <strong>High Accuracy</strong> - Advanced algorithms ensure precise transcription
                    </span>
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Zap className="h-6 w-6 text-green-600" />
                  <h3 className="font-serif font-semibold text-xl">Real-time Processing</h3>
                </div>
                <ul className="space-y-3 text-gray-600 dark:text-gray-300">
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-green-600 rounded-full"></span>
                    <span>
                      <strong>Live Transcription</strong> - See your words appear as you speak
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-green-600 rounded-full"></span>
                    <span>
                      <strong>Continuous Recognition</strong> - Handles long conversations and speeches
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-green-600 rounded-full"></span>
                    <span>
                      <strong>Confidence Scoring</strong> - Real-time accuracy indicators
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-green-600 rounded-full"></span>
                    <span>
                      <strong>Instant Feedback</strong> - Immediate processing status updates
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Supported Languages */}
        <Card className="shadow-lg border-0 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="font-serif text-2xl flex items-center gap-3">
              <Mic className="h-6 w-6 text-emerald-600" />
              Supported Languages
            </CardTitle>
            <CardDescription>Three major languages with full script and cultural support</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center space-y-4 p-6 bg-gradient-to-br from-orange-50 to-red-50 rounded-xl">
                <div className="text-4xl">🇮🇳</div>
                <h3 className="font-serif font-semibold text-xl">Hindi</h3>
                <div className="space-y-2">
                  <Badge variant="outline" className="bg-orange-100 text-orange-700 border-orange-200">
                    Devanagari Script
                  </Badge>
                  <p className="text-sm text-gray-600">
                    Full support for Hindi language with proper Devanagari script rendering and cultural context
                    awareness.
                  </p>
                </div>
              </div>

              <div className="text-center space-y-4 p-6 bg-gradient-to-br from-red-50 to-pink-50 rounded-xl">
                <div className="text-4xl">🇮🇳</div>
                <h3 className="font-serif font-semibold text-xl">Tamil</h3>
                <div className="space-y-2">
                  <Badge variant="outline" className="bg-red-100 text-red-700 border-red-200">
                    Tamil Script
                  </Badge>
                  <p className="text-sm text-gray-600">
                    Native Tamil script support with accurate character recognition and proper linguistic formatting.
                  </p>
                </div>
              </div>

              <div className="text-center space-y-4 p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl">
                <div className="text-4xl">🇺🇸</div>
                <h3 className="font-serif font-semibold text-xl">English</h3>
                <div className="space-y-2">
                  <Badge variant="outline" className="bg-blue-100 text-blue-700 border-blue-200">
                    Latin Script
                  </Badge>
                  <p className="text-sm text-gray-600">
                    Standard English recognition with support for various accents and speaking styles.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
