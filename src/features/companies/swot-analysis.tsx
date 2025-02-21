type SwotSection = {
  title: string;
  content: string;
};

const sections = ["Strengths:", "Weaknesses:", "Opportunities:", "Threats:"];

export function SwotAnalysis(text: string) {
  // Check if text contains at least 2 SWOT sections
  const containsSwotSections =
    sections.filter((section) => text.includes(section)).length >= 2;

  if (!containsSwotSections) {
    return text;
  }

  const swotSections: SwotSection[] = [];

  for (let i = 0; i < sections.length; i++) {
    const currentSection = sections[i];
    const nextSection = sections[i + 1];

    const startIndex = text.indexOf(currentSection);
    if (startIndex === -1) continue;

    const endIndex = nextSection ? text.indexOf(nextSection) : text.length;

    if (startIndex !== -1) {
      const content = text
        .slice(startIndex + currentSection.length, endIndex)
        .trim();

      swotSections.push({
        title: currentSection.replace(":", ""),
        content,
      });
    }
  }

  return (
    <div>
      {swotSections.map((section) => (
        <div key={section.title}>
          <strong>{section.title}:</strong>
          {"\n"}
          {section.content}
          {"\n\n"}
        </div>
      ))}
    </div>
  );
}
