export default function SmartMeaning() {
  const smartMeaning = [
    {
      title: "Specific",
      description: "Know what you're saving for.",
    },
    {
      title: "Measurable",
      description: "Set a dollar amount.",
    },
    {
      title: "Achievable",
      description: "Choose a realistic target.",
    },
    {
      title: "Relevant",
      description: "Choose a goal that matters.",
    },
    {
      title: "Time-bound",
      description: "Choose a goal that matters.",
    },
  ];
  return (
    <div>
      <h3 className="text-xl font-semibold">What SMART means</h3>
      <div className="grid grid-cols-2 gap-2">
        {smartMeaning.map((meaning, id) => (
          <div key={id} className="p-2 rounded-lg shadow space-y-1">
            <p className="text-xl text-Purple font-semibold">
              {meaning.title[0]}
            </p>
            <h3 className="font-semibold">{meaning.title}</h3>
            <p className="text-Gray-purple text-sm">{meaning.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
