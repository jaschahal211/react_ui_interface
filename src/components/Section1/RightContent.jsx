import RightCard from "./RightCard";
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
    img: "https://images.unsplash.com/photo-1600275669439-14e40452d20b?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    step: "2",
    description:
      "Clear guidance at every stage ensures decisions feel informed, supported, and aligned with real goals.",
    actionText: "Continue",
    showArrow: true
  },

  {
    id: 3,
    img: "https://images.unsplash.com/photo-1748785826535-302d607e3ddc?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDExfHx8ZW58MHx8fHx8",
    step: "3",
    description:
      "Our process builds trust by simplifying choices and highlighting benefits that matter most.",
    actionText: "Done",
    showArrow: true
  },
  {
  id: 4,
  img: "https://images.unsplash.com/photo-1685703207038-b8d1817049f3?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE1fHx8ZW58MHx8fHx8",
  step: "4",
  description:
    "We evaluate results together, making adjustments so progress always stays on track.",
  actionText: "Review",
  showArrow: true
},

{
  id: 5,
  img: "https://images.unsplash.com/photo-1696453424412-fe6ea4b2db54?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDI1fHx8ZW58MHx8fHx8",
  step: "5",
  description:
    "With clarity and confidence, you’re ready to move forward and achieve what you set out to do.",
  actionText: "Finish",
  showArrow: false
}

];

const RightContent = () => {
  return (
<div className="h-full shrink-0 overflow-x-auto overflow-y-hidden p-6 w-2/3 flex flex-nowrap gap-10 min-w-max">
      {cards.map(card => (
        <RightCard
          key={card.id}
          img={card.img}
          step={card.step}
          description={card.description}
          actionText={card.actionText}
          showArrow={card.showArrow}
        />
      ))}
    </div>
  );
};

export default RightContent;
