import { v4 as uuidv4 } from 'uuid';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Realistic mock projects with diverse research topics
const mockProjects = [
  {
    title: "Quantum Computing Applications in Drug Discovery",
    description: "A comprehensive study on leveraging quantum algorithms for molecular simulation and pharmaceutical research",
    difficulty: "advanced",
    persona: "professor",
    languages: ["en", "es", "fr"],
    fileName: "quantum-drug-discovery.pdf",
    extractedText: "Quantum computing represents a paradigm shift in computational drug discovery. This paper explores how quantum algorithms, particularly Variational Quantum Eigensolver (VQE) and Quantum Approximate Optimization Algorithm (QAOA), can simulate molecular interactions with unprecedented accuracy. Our research demonstrates a 40% improvement in binding affinity predictions compared to classical methods. We tested our approach on 500 protein-ligand complexes, achieving results that match experimental data within 2% margin of error. The implications for accelerating drug development pipelines are substantial, potentially reducing discovery time from years to months.",
    status: "completed",
    progress: 100,
    summary: "This groundbreaking research demonstrates how quantum computing can revolutionize pharmaceutical development by providing more accurate molecular simulations, potentially cutting drug discovery time by 60%.",
    script: "Welcome to today's exploration of quantum computing in drug discovery...",
    quiz: {
      questions: [
        {
          question: "What is the primary advantage of quantum computing in drug discovery?",
          options: [
            "Lower computational costs",
            "More accurate molecular simulations",
            "Faster data storage",
            "Better user interfaces"
          ],
          answer: "More accurate molecular simulations"
        }
      ]
    },
    slides: ["Introduction to Quantum Computing", "VQE Algorithm Overview", "Drug Discovery Applications", "Results and Future Directions"],
    translations: {
      es: { summary: "Esta investigación innovadora demuestra cómo la computación cuántica puede revolucionar el desarrollo farmacéutico..." },
      fr: { summary: "Cette recherche révolutionnaire démontre comment l'informatique quantique peut révolutionner le développement pharmaceutique..." }
    }
  },
  {
    title: "Climate Change Impact on Marine Biodiversity",
    description: "Long-term study analyzing coral reef ecosystems and species adaptation patterns",
    difficulty: "intermediate",
    persona: "enthusiast",
    languages: ["en", "de"],
    fileName: "marine-biodiversity-climate.pdf",
    extractedText: "Over a 15-year period, we monitored 23 coral reef sites across the Pacific Ocean, documenting the effects of rising ocean temperatures and acidification. Our findings reveal that while 34% of coral species showed significant bleaching, certain resilient species demonstrated remarkable adaptation mechanisms. Temperature increases of 1.5°C correlated with a 28% decline in fish diversity, but some species exhibited behavioral adaptations, including altered feeding patterns and migration timing. The study emphasizes the urgent need for marine protected areas and carbon emission reductions.",
    status: "completed",
    progress: 100,
    summary: "A 15-year longitudinal study reveals both alarming biodiversity losses and surprising adaptation mechanisms in coral reef ecosystems facing climate change.",
    script: "Dive into the fascinating world of marine ecosystems...",
    quiz: {
      questions: [
        {
          question: "What percentage of coral species showed significant bleaching?",
          options: ["15%", "28%", "34%", "50%"],
          answer: "34%"
        }
      ]
    },
    slides: ["Study Overview", "Methodology", "Coral Bleaching Patterns", "Species Adaptation", "Conservation Recommendations"],
    translations: {
      de: { summary: "Eine 15-jährige Langzeitstudie zeigt sowohl alarmierende Biodiversitätsverluste als auch überraschende Anpassungsmechanismen..." }
    }
  },
  {
    title: "Neural Networks for Real-Time Language Translation",
    description: "Novel transformer architecture achieving human-level translation accuracy",
    difficulty: "advanced",
    persona: "professional",
    languages: ["en", "zh", "ja"],
    fileName: "neural-translation-system.pdf",
    extractedText: "We present TranslateX, a novel neural architecture combining attention mechanisms with contextual embeddings to achieve 96.8% translation accuracy across 50 language pairs. Unlike previous models, TranslateX incorporates cultural context and idiomatic expressions through a specialized Cultural Context Layer (CCL). Trained on 2 billion sentence pairs, the model demonstrates superior performance in handling ambiguous phrases, achieving BLEU scores of 42.3 for English-Chinese and 44.1 for English-Japanese translations. Real-time processing capabilities enable translation latency under 100ms.",
    status: "completed",
    progress: 100,
    summary: "TranslateX introduces a breakthrough neural architecture that achieves near-human translation quality by incorporating cultural context, setting new benchmarks in machine translation.",
    script: "Today we explore the cutting edge of neural machine translation...",
    quiz: {
      questions: [
        {
          question: "What is the key innovation in TranslateX?",
          options: [
            "Faster processing speed",
            "Cultural Context Layer",
            "Smaller model size",
            "Lower training costs"
          ],
          answer: "Cultural Context Layer"
        }
      ]
    },
    slides: ["Introduction", "Architecture Overview", "Cultural Context Layer", "Performance Metrics", "Applications"],
    translations: {
      zh: { summary: "TranslateX引入了突破性的神经架构，通过融入文化背景实现接近人类的翻译质量..." },
      ja: { summary: "TranslateXは、文化的背景を組み込むことで人間に近い翻訳品質を実現する画期的なニューラルアーキテクチャを導入..." }
    }
  },
  {
    title: "Sustainable Urban Agriculture: Vertical Farming Economics",
    description: "Economic analysis of vertical farming systems in metropolitan areas",
    difficulty: "beginner",
    persona: "storyteller",
    languages: ["en"],
    fileName: "vertical-farming-economics.pdf",
    extractedText: "This study examines the economic viability of vertical farming in five major cities: New York, Singapore, Tokyo, Dubai, and Amsterdam. Our analysis reveals that vertical farms can produce 20 times more yield per square meter compared to traditional agriculture while using 95% less water. Initial capital costs average $2.5 million for a 10,000 sq ft facility, with break-even points typically reached within 4-6 years. Energy costs remain the primary challenge, accounting for 30% of operational expenses. However, proximity to urban markets reduces transportation costs by 80%, and year-round production eliminates seasonal price fluctuations.",
    status: "completed",
    progress: 100,
    summary: "Vertical farming emerges as economically viable in urban settings, offering 20x yield increases and 95% water savings, with break-even achieved in 4-6 years despite high energy costs.",
    script: "Imagine a farm in the heart of a bustling city...",
    quiz: {
      questions: [
        {
          question: "How much more yield per square meter does vertical farming produce?",
          options: ["5 times", "10 times", "20 times", "50 times"],
          answer: "20 times"
        }
      ]
    },
    slides: ["Urban Agriculture Challenge", "Vertical Farming Basics", "Economic Analysis", "Case Studies", "Future Outlook"],
    translations: {}
  },
  {
    title: "Blockchain Technology in Supply Chain Management",
    description: "Implementation framework for transparent and secure supply chain tracking",
    difficulty: "intermediate",
    persona: "professor",
    languages: ["en", "ko"],
    fileName: "blockchain-supply-chain.pdf",
    extractedText: "We developed and deployed a blockchain-based supply chain tracking system across 15 manufacturing companies, monitoring 50,000 products over 18 months. The system utilizes Ethereum smart contracts to automate verification processes and ensure data immutability. Results show a 67% reduction in counterfeit products, 45% faster dispute resolution, and 30% improvement in inventory accuracy. Transaction costs decreased by 22% due to reduced intermediary involvement. The system's transparency enabled real-time tracking from raw material sourcing to end consumer, significantly enhancing trust and accountability.",
    status: "completed",
    progress: 100,
    summary: "Blockchain implementation in supply chains demonstrates dramatic improvements: 67% reduction in counterfeits, 45% faster dispute resolution, and enhanced transparency across the entire product lifecycle.",
    script: "Let's explore how blockchain is transforming supply chain management...",
    quiz: {
      questions: [
        {
          question: "What was the reduction in counterfeit products?",
          options: ["45%", "55%", "67%", "75%"],
          answer: "67%"
        }
      ]
    },
    slides: ["Supply Chain Challenges", "Blockchain Fundamentals", "Implementation Framework", "Results", "Industry Impact"],
    translations: {
      ko: { summary: "공급망에서의 블록체인 구현은 극적인 개선을 보여줍니다: 위조품 67% 감소, 분쟁 해결 45% 단축..." }
    }
  }
];

function generateMockProjects() {
  const projects = mockProjects.map(project => {
    const createdDate = new Date();
    createdDate.setDate(createdDate.getDate() - Math.floor(Math.random() * 60)); // Random date within last 60 days
    
    return {
      id: uuidv4(),
      ...project,
      filePath: path.join(__dirname, '../uploads', `${uuidv4()}.pdf`),
      createdAt: createdDate.toISOString(),
      updatedAt: createdDate.toISOString(),
      completedAt: project.status === 'completed' ? createdDate.toISOString() : null,
      error: null
    };
  });

  return projects;
}

// Generate and save mock data
const mockData = generateMockProjects();
const outputPath = path.join(__dirname, '../data/projects.json');

// Ensure data directory exists
const dataDir = path.dirname(outputPath);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

fs.writeFileSync(outputPath, JSON.stringify(mockData, null, 2));

console.log(`✅ Generated ${mockData.length} mock projects`);
console.log(`📁 Saved to: ${outputPath}`);
console.log('\nProject titles:');
mockData.forEach((p, i) => {
  console.log(`${i + 1}. ${p.title} (${p.difficulty}, ${p.languages.length} languages)`);
});

export default mockData;
