import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'
const cards = [
  {
    id: 1,
    img: "https://images.unsplash.com/photo-1600275669283-4bf2bb8a990c?q=80&w=1587&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    step: "1",
    description:
      "We help prospective customers understand value quickly, explore options confidently, and move forward with solutions that truly match their needs.",
    actionText: "Satisfied",
    showArrow: true
  },

  {
    id: 2,
    img: "https://unsplash.com/photos/shallow-focus-photo-of-woman-in-gray-jacket-0Zx1bDv5BNY",
    step: "2",
    description:
      "Clear guidance at every stage ensures decisions feel informed, supported, and aligned with real goals.",
    actionText: "Continue",
    showArrow: true
  },

  {
    id: 3,
    img: "https://unsplash.com/photos/woman-in-blue-dress-shirt-and-blue-denim-jeans-standing-beside-brown-wooden-chair-tYaccl19A3Q",
    step: "3",
    description:
      "Our process builds trust by simplifying choices and highlighting benefits that matter most.",
    actionText: "Done",
    showArrow: false
  }
];


const App = () => {
  return (
    <div > 
      <Section1 /> 

    </div>
  )
}

export default App