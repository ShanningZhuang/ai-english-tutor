import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface Question {
  id: number
  question: string
  options: string[]
  correctAnswer: number
  explanation?: string
}

interface LessonContentProps {
  title: string
  content: string
  questions: Question[]
}

export default function LessonContent({ title, content, questions }: LessonContentProps) {
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: number }>({})
  const [showResults, setShowResults] = useState(false)

  const handleAnswerSelect = (questionId: number, optionIndex: number) => {
    if (!showResults) {
      setSelectedAnswers(prev => ({
        ...prev,
        [questionId]: optionIndex
      }))
    }
  }

  const handleSubmit = () => {
    setShowResults(true)
  }

  const resetQuiz = () => {
    setSelectedAnswers({})
    setShowResults(false)
  }

  const getScore = () => {
    let correct = 0
    questions.forEach(q => {
      if (selectedAnswers[q.id] === q.correctAnswer) {
        correct++
      }
    })
    return { correct, total: questions.length }
  }

  return (
    <div className="space-y-6">
      {/* Lesson Title */}
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center">
            {title}
          </CardTitle>
        </CardHeader>
      </Card>

      {/* Lesson Content */}
      <Card>
        <CardContent className="p-6">
          <div
            className="prose prose-lg max-w-none leading-relaxed"
            dangerouslySetInnerHTML={{ __html: content }}
          />
        </CardContent>
      </Card>

      {/* Interactive Exercises */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">练习题</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {questions.map((question, index) => (
            <div key={question.id} className="space-y-3">
              <h3 className="font-semibold text-lg">
                {index + 1}. {question.question}
              </h3>

              <div className="space-y-2">
                {question.options.map((option, optionIndex) => {
                  const isSelected = selectedAnswers[question.id] === optionIndex
                  const isCorrect = optionIndex === question.correctAnswer
                  const isWrong = showResults && isSelected && !isCorrect

                  return (
                    <button
                      key={optionIndex}
                      onClick={() => handleAnswerSelect(question.id, optionIndex)}
                      className={cn(
                        "w-full text-left p-3 rounded-lg border transition-colors",
                        "hover:bg-accent/50",
                        {
                          "bg-primary/10 border-primary": isSelected && !showResults,
                          "bg-green-100 border-green-500 text-green-800": showResults && isCorrect,
                          "bg-red-100 border-red-500 text-red-800": isWrong,
                          "border-gray-200": !isSelected || !showResults
                        }
                      )}
                      disabled={showResults}
                    >
                      <span className="font-medium mr-2">
                        {String.fromCharCode(65 + optionIndex)}.
                      </span>
                      {option}
                    </button>
                  )
                })}
              </div>

              {showResults && question.explanation && (
                <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm text-blue-800">
                    <strong>解释:</strong> {question.explanation}
                  </p>
                </div>
              )}
            </div>
          ))}

          {showResults && (
            <div className="mt-6 p-4 bg-gray-50 rounded-lg text-center">
              <p className="text-lg font-semibold mb-2">
                得分: {getScore().correct}/{getScore().total}
              </p>
              <p className="text-gray-600 mb-4">
                正确率: {Math.round((getScore().correct / getScore().total) * 100)}%
              </p>
              <Button onClick={resetQuiz} variant="outline">
                重新答题
              </Button>
            </div>
          )}

          {!showResults && Object.keys(selectedAnswers).length === questions.length && (
            <div className="text-center">
              <Button onClick={handleSubmit} className="px-8">
                提交答案
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}