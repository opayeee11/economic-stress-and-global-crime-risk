import Navbar from "./Navbar";

function MoralGoals() {
  const goals = [
    {
      title: "1. Live in Alignment with Your Values",
      description:
        "Make decisions and take actions that reflect your core beliefs and principles. This alignment reduces internal conflict, leading to greater self-respect and fulfillment. When your actions mirror your values, you experience more purpose and a deeper sense of well-being.",
    },
    {
      title: "2. Practice Radical Honesty with Yourself",
      description:
        "Be truthful with yourself about your feelings, desires, and motivations, even when it’s uncomfortable. Self-deception creates internal chaos and prevents personal growth. Embracing the truth about your thoughts and emotions allows you to make empowered decisions and build a more authentic life.",
    },
    {
      title: "3. Strive for Consistent Kindness",
      description:
        "Treat others with respect, empathy, and generosity, even when it’s difficult or inconvenient. Kindness fosters trust, strengthens relationships, and increases your own sense of happiness. It contributes to a positive environment and enriches your emotional health.",
    },
    {
      title: "4. Take Responsibility Instead of Placing Blame",
      description:
        "Own your actions, decisions, and mistakes, rather than shifting responsibility to others or external circumstances. Taking accountability empowers you to learn, grow, and make better choices in the future. Blaming others can undermine your personal development and create unnecessary stress.",
    },
    {
      title: "5. Maintain Emotional Integrity",
      description:
        "Be true to your emotions and express them honestly, while respecting others’ feelings. Hiding or suppressing emotions can lead to resentment, anxiety, and emotional instability. Healthy emotional expression promotes authenticity, self-understanding, and stronger relationships.",
    },
    {
      title: "6. Choose Long-Term Good Over Short-Term Comfort",
      description:
        "Make decisions that benefit your future well-being, even if they are difficult in the present moment. Opting for immediate gratification can lead to regret, while prioritizing long-term goals fosters resilience, greater satisfaction, and overall life satisfaction.",
    },
    {
      title: "7. Practice Empathic Understanding",
      description:
        "Before reacting to others, make an effort to understand their perspective. This fosters compassion and reduces conflict. Empathy improves relationships and emotional intelligence, and helps you to respond thoughtfully rather than impulsively.",
    },
    {
      title: "8. Grow Through Mistakes Instead of Hiding Them",
      description:
        "See mistakes as opportunities for learning and personal growth, not as failures to be avoided or denied. Embracing your imperfections and reflecting on them allows you to build resilience and move forward with greater wisdom.",
    },
    {
      title: "9. Commit to Fairness and Reciprocity",
      description:
        "Ensure that your relationships and interactions are balanced, with mutual respect and a sense of fairness. Reciprocity in relationships strengthens trust, creates emotional safety, and contributes to more fulfilling and equitable exchanges.",
    },
    {
      title: "10. Protect Your Inner Peace Without Hurting Others",
      description:
        "Set healthy boundaries to protect your emotional and mental well-being, while still maintaining respect for others. Clear boundaries prevent burnout, resentment, and stress, while fostering healthier, more harmonious relationships.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans relative">
      {/* NAVBAR */}
      <div className="w-full fixed top-0 left-0 z-50">
        <Navbar />
      </div>

      {/* CONTENT */}
      <div className="pt-15 px-6 md:px-20">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-10 text-center text-red-500">
          Moral Goals
        </h1>

        <div className="grid gap-8 md:grid-cols-2">
          {goals.map((goal, index) => (
            <div
              key={index}
              className="bg-gray-800 rounded-lg shadow-lg p-6 hover:bg-gray-700 transition"
            >
              <h2 className="text-xl font-semibold mb-3 text-blue-300">
                {goal.title}
              </h2>
              <p className="text-gray-300 text-sm leading-relaxed">
                {goal.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MoralGoals;