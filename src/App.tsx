import MainLayout from '@/components/layout/MainLayout'
import LessonContent from '@/features/lesson/LessonContent'
import SidePanel from '@/features/side-panel/SidePanel'

const sampleLessonData = {
  title: "高中英语阅读理解：科技对社会的影响",
  content: `
    <div>
      <h3>The Double-Edged Sword of Technology</h3>
      <p>Technology, an undeniable force in modern society, presents a complex <strong>duality</strong>. On one hand, it has <em>revolutionized</em> communication, connecting people across continents in an instant. Medical advancements, driven by technological <strong>innovation</strong>, have saved countless lives and extended human lifespans. Information is more accessible than ever before, empowering individuals with knowledge at their fingertips.</p>

      <p>However, this sword has a second edge. The constant <em>connectivity</em> has been linked to a rise in anxiety and a decline in deep, focused work. <strong>Automation</strong>, while efficient, poses a threat to traditional job markets. Furthermore, the <em>digital divide</em> separates those with access to technology from those without, creating new forms of inequality.</p>

      <p>As we navigate this technological landscape, we must acknowledge both its tremendous benefits and its potential pitfalls. The key lies in finding balance—harnessing technology's power while mitigating its negative impacts on society and individual well-being.</p>

      <p><strong>Key Vocabulary:</strong> <em>duality, revolutionize, innovation, connectivity, automation, digital divide</em></p>
    </div>
  `,
  questions: [
    {
      id: 1,
      question: "What does the phrase 'double-edged sword' suggest about technology?",
      options: [
        "Technology is dangerous and should be avoided",
        "Technology has both positive and negative aspects",
        "Technology is only beneficial for communication",
        "Technology is too complex for most people to understand"
      ],
      correctAnswer: 1,
      explanation: "A 'double-edged sword' is a metaphor that means something has both positive and negative consequences. The article explains that technology brings benefits like improved communication and medical advances, but also causes problems like anxiety and job displacement."
    },
    {
      id: 2,
      question: "According to the passage, what is one negative effect of constant connectivity?",
      options: [
        "Improved access to information",
        "Better medical treatments",
        "Increased anxiety levels",
        "Enhanced global communication"
      ],
      correctAnswer: 2,
      explanation: "The passage specifically states that 'constant connectivity has been linked to a rise in anxiety and a decline in deep, focused work.'"
    },
    {
      id: 3,
      question: "What does 'digital divide' refer to in the context of this passage?",
      options: [
        "The difference between old and new technology",
        "The gap between those who have access to technology and those who don't",
        "The separation between online and offline activities",
        "The division of digital information into categories"
      ],
      correctAnswer: 1,
      explanation: "The digital divide refers to the inequality between people who have access to modern technology and those who don't, which can create or worsen social and economic inequalities."
    }
  ]
}

function App() {
  return (
    <MainLayout
      sidebar={<SidePanel />}
    >
      <LessonContent
        title={sampleLessonData.title}
        content={sampleLessonData.content}
        questions={sampleLessonData.questions}
      />
    </MainLayout>
  )
}

export default App
