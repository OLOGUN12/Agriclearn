
import { Week, FaqItem } from './types';

export const courseData: Week[] = [
  {
    id: 1,
    title: "Week One: Introduction to Agricultural Science",
    lessons: [
      { title: "Lesson 1: Definition, Scope, and Importance", description: "Understand the fundamentals of agriculture as both an art and a science." },
      { title: "Lesson 2: Brief History of Agricultural Development", description: "Trace the evolution of farming from pre-colonial subsistence to modern policies." },
      { title: "Lesson 3: Branches of Agriculture", description: "Explore diverse fields like Crop Science, Animal Science, and Agricultural Economics." },
      { title: "Lesson 4: Roles in the Economy and Rural Development", description: "Analyze agriculture's impact on national income, employment, and social stability." },
      { title: "Lesson 5: Careers in Agriculture", description: "Discover traditional and emerging career paths in agribusiness, research, and technology." },
    ]
  },
  {
    id: 2,
    title: "Week Two: Farming Systems & Land Tenure",
    lessons: [
      { title: "Lesson 2.1: Subsistence vs. Commercial Farming", description: "Compare and contrast farming for survival versus farming for profit." },
      { title: "Lesson 2.2: Major Farming Systems", description: "Learn about Mixed, Plantation, Shifting Cultivation, Pastoral, and Mechanized farming." },
      { title: "Lesson 2.3: Intensive vs. Extensive Farming", description: "Understand the differences in land use, labor, and capital intensity." },
      { title: "Lesson 2.4: Modern Farming and Agribusiness", description: "Explore the integration of technology and business principles in agriculture." },
      { title: "Lesson 2.5: Land Ownership and Tenure Systems", description: "Analyze Communal, Private, Inheritance, and Government land systems in Nigeria." },
    ]
  },
  {
    id: 3,
    title: "Week Three: Soil Science & Environmental Challenges",
    lessons: [
        { title: "Lesson 3.1: Soil Formation, Types, and Properties", description: "Delve into the foundation of agriculture: the soil. Learn about its physical, chemical, and biological properties." },
        { title: "Lesson 3.2: Soil Fertility and Conservation", description: "Master techniques for maintaining and improving soil health to ensure long-term productivity." },
        { title: "Lesson 3.3: Soil Erosion and Desertification", description: "Understand the causes, effects, and control measures for these critical environmental threats." },
        { title: "Lesson 3.4: Agriculture and the Natural Environment", description: "Examine the deep interconnection between farming practices and environmental factors like climate and deforestation." },
    ]
  },
  {
    id: 4,
    title: "Week Four: Principles of Crop Production",
    lessons: [
      { title: "Lesson 4.1: Classification of Crops", description: "Learn how crops are classified by use, lifecycle, and other criteria to optimize farm planning." },
      { title: "Lesson 4.2: Conditions for Crop Growth", description: "Identify the essential environmental and soil conditions required for optimal plant development." },
      { title: "Lesson 4.3: Land Preparation, Planting, and Harvesting", description: "Walk through the critical stages of the crop production cycle from start to finish." },
      { title: "Lesson 4.4: Common Pests and Diseases (IPM)", description: "Explore sustainable pest and disease management using the Integrated Pest Management (IPM) approach." },
    ]
  },
  {
    id: 5,
    title: "Week Five: Principles of Animal Husbandry",
    lessons: [
      { title: "Lesson 5.1: Classification of Farm Animals", description: "Understand how farm animals are classified by purpose, anatomy, and habitat." },
      { title: "Lesson 5.2: Animal Housing and Nutrition", description: "Learn the fundamentals of providing adequate shelter and balanced diets for livestock." },
      { title: "Lesson 5.3: Breeding Systems and Reproduction", description: "Explore various breeding systems and reproduction methods to improve livestock genetics." },
      { title: "Lesson 5.4: Common Diseases and Management", description: "Identify common livestock diseases in Nigeria and learn effective prevention and management practices." },
    ]
  },
  {
    id: 6,
    title: "Week Six: Sustainable Agriculture, Policies & Modern Trends",
    lessons: [
      { title: "Lesson 6.1: Sustainable Agricultural Practices", description: "Dive into organic farming, crop rotation, and agroforestry as keys to environmental health." },
      { title: "Lesson 6.2: Forestry and Forest Uses", description: "Understand the vital role of forests in climate regulation, biodiversity, and the economy." },
      { title: "Lesson 6.3: Problems of Agricultural Development", description: "Analyze the deep-rooted structural, financial, and institutional challenges in Nigerian agriculture." },
      { title: "Lesson 6.4: Government Roles and Policies", description: "Review major government initiatives like OFN, Green Revolution, and the Agricultural Transformation Agenda (ATA)." },
      { title: "Lesson 6.5: Agricultural Extension and Communication", description: "Explore the methods used to disseminate new farming technologies and knowledge to rural communities." },
      { title: "Lesson 6.6: Agricultural Marketing and Trade", description: "Understand the value chain, from getting produce from farm to market, including local and international trade dynamics." },
      { title: "Lesson 6.7: Smart Farming (Drones, AI, IoT)", description: "Discover the technological revolution in agriculture with precision farming tools." },
      { title: "Lesson 6.8: Agribusiness and Entrepreneurship", description: "Learn to view agriculture as a dynamic business enterprise that fosters innovation and creates jobs." },
    ]
  }
];


export const faqData: FaqItem[] = [
    {
        question: "Who is this course for?",
        answer: "This course is designed for undergraduate students, aspiring agricultural entrepreneurs, and anyone interested in understanding the foundational principles and modern trends in agricultural science, with a special focus on the Nigerian context."
    },
    {
        question: "What are the prerequisites for this course?",
        answer: "There are no formal prerequisites. A keen interest in science, economics, and environmental sustainability is beneficial. The course starts with basic concepts and builds up to more complex topics."
    },
    {
        question: "How will I be assessed?",
        answer: "Each lesson includes reflection questions, and many feature a Tutor-Marked Assignment (TMA). Assessment is designed to test your understanding and ability to apply concepts to real-world scenarios."
    },
    {
        question: "Is this course relevant outside of Nigeria?",
        answer: "Absolutely. While many examples are specific to Nigeria, the core principles of agricultural science, sustainable practices, and agribusiness are globally applicable. The course provides a strong foundation for understanding agriculture in tropical regions worldwide."
    }
];